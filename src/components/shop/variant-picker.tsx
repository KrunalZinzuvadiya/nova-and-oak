"use client";

import { Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ColorPicker({ product, value, onChange }: { product: Product; value: string; onChange: (v: string) => void }) {
  if (product.colors.length === 0) return null;
  return (
    <fieldset>
      <legend className="mb-3 text-sm">
        <span className="font-semibold">Colour</span> <span className="text-muted-foreground">— {value}</span>
      </legend>
      <div className="flex flex-wrap gap-3">
        {product.colors.map((c) => {
          const selected = c.name === value;
          return (
            <label key={c.name} className="relative cursor-pointer" title={c.name}>
              <input type="radio" name={`color-${product.id}`} value={c.name} checked={selected} onChange={() => onChange(c.name)} className="peer sr-only" />
              <span
                className={cn(
                  "grid size-10 place-items-center rounded-full ring-1 ring-foreground/15 ring-offset-[3px] ring-offset-background transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent",
                  selected && "ring-2 ring-foreground",
                )}
                style={{ background: c.hex }}
              >
                {selected ? <Check className="size-4 text-white mix-blend-difference" aria-hidden /> : null}
              </span>
              <span className="sr-only">{c.name}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function SizePicker({
  product,
  value,
  onChange,
  onSizeGuide,
  error,
}: {
  product: Product;
  value: string | null;
  onChange: (v: string) => void;
  onSizeGuide?: () => void;
  error?: boolean;
}) {
  if (product.sizes.length <= 1) return null;
  return (
    <fieldset aria-describedby={error ? `size-error-${product.id}` : undefined}>
      <div className="mb-3 flex items-center justify-between text-sm">
        <legend className="font-semibold">
          Size {value ? <span className="font-normal text-muted-foreground">— {value}</span> : null}
        </legend>
        {onSizeGuide ? (
          <button type="button" onClick={onSizeGuide} className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
            Size guide
          </button>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {product.sizes.map((s) => {
          const out = product.stock <= 0 || product.soldOutSizes?.includes(s);
          const selected = value === s;
          return (
            <label key={s} className={cn("relative", out ? "cursor-not-allowed" : "cursor-pointer")}>
              <input type="radio" name={`size-${product.id}`} value={s} checked={selected} disabled={out} onChange={() => onChange(s)} className="peer sr-only" />
              <span
                className={cn(
                  "flex h-11 min-w-14 items-center justify-center rounded-full border px-4 text-sm font-medium transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent",
                  selected ? "border-foreground bg-foreground text-background" : "hover:border-foreground",
                  out && "text-muted-foreground/60 line-through decoration-1 hover:border-border",
                  error && !selected && !out && "border-danger/60",
                )}
              >
                {s}
              </span>
              {out ? <span className="sr-only"> (sold out)</span> : null}
            </label>
          );
        })}
      </div>
      {error ? (
        <p id={`size-error-${product.id}`} role="alert" className="mt-2 text-xs font-medium text-danger">
          Please choose a size.
        </p>
      ) : null}
    </fieldset>
  );
}

export function StockNote({ stock }: { stock: number }) {
  if (stock <= 0)
    return (
      <p className="flex items-center gap-2 text-sm text-danger">
        <span className="size-2 rounded-full bg-danger" aria-hidden />
        Sold out — check back soon
      </p>
    );
  if (stock <= 6)
    return (
      <p className="flex items-center gap-2 text-sm text-accent">
        <span className="relative flex size-2" aria-hidden>
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative size-2 rounded-full bg-accent" />
        </span>
        Only {stock} left — order soon
      </p>
    );
  return (
    <p className="flex items-center gap-2 text-sm text-success">
      <span className="size-2 rounded-full bg-success" aria-hidden />
      In stock, ready to ship
    </p>
  );
}
