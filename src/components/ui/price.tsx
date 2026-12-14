import { discountPercent, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Price({ price, compareAt, className, showBadge }: { price: number; compareAt?: number; className?: string; showBadge?: boolean }) {
  const off = discountPercent(price, compareAt);
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2", className)}>
      <span className={cn("font-semibold tabular-nums", off && "text-accent")}>{formatPrice(price)}</span>
      {off ? (
        <>
          <s className="text-[0.85em] text-muted-foreground tabular-nums">
            <span className="sr-only">Was </span>
            {formatPrice(compareAt!)}
          </s>
          {showBadge ? <span className="text-[0.75em] font-bold uppercase tracking-wider text-accent">−{off}%</span> : null}
        </>
      ) : null}
    </div>
  );
}
