"use client";

import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { QuantityStepper } from "@/components/ui/quantity";
import { formatPrice } from "@/lib/format";
import type { CartLine } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";

export function CartLineItem({ line, index, onNavigate, compact }: { line: CartLine; index: number; onNavigate?: () => void; compact?: boolean }) {
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const restore = useCart((s) => s.restore);

  const onRemove = () => {
    const removed = remove(line.key);
    if (!removed) return;
    toast(`Removed ${line.name}`, { action: { label: "Undo", onClick: () => restore(removed, index) }, duration: 6000 });
  };

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/product/${line.slug}`}
        onClick={onNavigate}
        className={cn("relative shrink-0 overflow-hidden rounded-md bg-muted", compact ? "h-28 w-[5.5rem]" : "h-36 w-28 md:h-44 md:w-36")}
        aria-label={line.name}
        tabIndex={-1}
      >
        <Image src={line.image} alt="" fill sizes="150px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/product/${line.slug}`} onClick={onNavigate} className={cn("block font-medium leading-snug transition hover:text-accent", !compact && "font-display text-xl md:text-2xl")}>
              {line.name}
            </Link>
            <p className="mt-1 text-xs text-muted-foreground">
              {[line.color, line.size].filter(Boolean).join(" · ")}
              {!compact ? <span className="block pt-1">{formatPrice(line.price)} each</span> : null}
            </p>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="-mr-1 -mt-1 grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label={`Remove ${line.name}`}
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <QuantityStepper size="sm" value={line.quantity} max={line.maxQuantity} onChange={(q) => setQuantity(line.key, q)} label={`Quantity for ${line.name}`} />
          <p className="font-semibold tabular-nums">{formatPrice(line.price * line.quantity)}</p>
        </div>
      </div>
    </li>
  );
}
