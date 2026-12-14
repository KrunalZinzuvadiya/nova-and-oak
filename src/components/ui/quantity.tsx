"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  label = "Quantity",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
}) {
  const btn = cn("grid place-items-center transition hover:bg-muted disabled:opacity-30", size === "sm" ? "size-8" : "size-11");
  return (
    <div className="inline-flex items-center rounded-full border" role="group" aria-label={label}>
      <button type="button" className={cn(btn, "rounded-l-full")} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="size-3.5" aria-hidden />
      </button>
      <output aria-live="polite" className={cn("min-w-8 text-center text-sm font-semibold tabular-nums", size === "md" && "min-w-10")}>
        {value}
      </output>
      <button type="button" className={cn(btn, "rounded-r-full")} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
