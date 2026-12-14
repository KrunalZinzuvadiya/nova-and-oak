import { Check, Package, PackageCheck, Truck, Home } from "lucide-react";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const stages: { status: OrderStatus; label: string; icon: typeof Check }[] = [
  { status: "Processing", label: "Order placed", icon: Check },
  { status: "Packed", label: "Packed", icon: Package },
  { status: "Shipped", label: "Shipped", icon: Truck },
  { status: "Out for delivery", label: "Out for delivery", icon: PackageCheck },
  { status: "Delivered", label: "Delivered", icon: Home },
];

/** Horizontal (desktop) / vertical (mobile) tracking timeline. */
export function OrderTimeline({ status, date }: { status: OrderStatus; date: string }) {
  const current = stages.findIndex((s) => s.status === status);
  if (status === "Cancelled") return <p className="rounded-md bg-danger/10 p-4 text-sm text-danger">This order was cancelled and refunded.</p>;
  const base = new Date(date).getTime();
  return (
    <ol className="relative grid gap-6 sm:grid-cols-5 sm:gap-2">
      {stages.map((s, i) => {
        const done = i <= current;
        const Icon = s.icon;
        const when = new Date(base + i * 86400000 * 1.2);
        return (
          <li key={s.status} className="relative flex gap-4 sm:flex-col sm:items-center sm:gap-3 sm:text-center">
            {i < stages.length - 1 ? (
              <span
                aria-hidden
                className={cn(
                  "absolute left-[19px] top-10 h-[calc(100%-1rem)] w-px sm:left-[calc(50%+24px)] sm:top-5 sm:h-px sm:w-[calc(100%-48px)]",
                  i < current ? "bg-foreground" : "bg-border",
                )}
              />
            ) : null}
            <span className={cn("relative grid size-10 shrink-0 place-items-center rounded-full border-2 transition", done ? "border-foreground bg-foreground text-background" : "bg-background text-muted-foreground", i === current && "ring-4 ring-accent/30")}>
              <Icon className="size-4" aria-hidden />
            </span>
            <span>
              <span className={cn("block text-sm font-semibold", !done && "text-muted-foreground")}>
                {s.label}
                <span className="sr-only">{done ? " — completed" : " — pending"}</span>
              </span>
              <span className="text-xs text-muted-foreground">
                {done ? when.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Pending"}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
