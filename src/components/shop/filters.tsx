"use client";

import { Check, Star, X } from "lucide-react";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { allColors, allSizes, PRICE_MAX, PRICE_MIN, type Filters } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import type { CategorySlug } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = { filters: Filters; onChange: (patch: Partial<Filters>) => void };

const sizeGroups = [
  { label: "Clothing", sizes: allSizes.filter((s) => ["XS", "S", "M", "L", "XL"].includes(s)) },
  { label: "Footwear (UK)", sizes: allSizes.filter((s) => s.startsWith("UK")) },
];

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function PriceFilter({ filters, onChange }: Props) {
  const [range, setRange] = useState<[number, number]>([filters.min, filters.max]);
  const [synced, setSynced] = useState<[number, number]>([filters.min, filters.max]);
  // keep local slider state in step with URL changes (e.g. "clear all")
  if (synced[0] !== filters.min || synced[1] !== filters.max) {
    setSynced([filters.min, filters.max]);
    setRange([filters.min, filters.max]);
  }
  return (
    <div className="px-1 pt-2">
      <Slider
        min={PRICE_MIN}
        max={PRICE_MAX}
        step={500}
        minStepsBetweenThumbs={1}
        value={range}
        onValueChange={(v) => setRange([v[0]!, v[1]!])}
        onValueCommit={(v) => onChange({ min: v[0]!, max: v[1]! })}
        thumbLabels={["Minimum price", "Maximum price"]}
      />
      <div className="mt-4 flex items-center justify-between text-sm tabular-nums">
        <span className="rounded-full border px-3 py-1">{formatPrice(range[0])}</span>
        <span className="h-px w-6 bg-border" aria-hidden />
        <span className="rounded-full border px-3 py-1">{formatPrice(range[1])}</span>
      </div>
    </div>
  );
}

export function FilterPanel({ filters, onChange }: Props) {
  const counts = Object.fromEntries(categories.map((c) => [c.slug, products.filter((p) => p.category === c.slug).length]));
  return (
    <Accordion type="multiple" defaultValue={["category", "price", "size", "color", "rating", "availability"]}>
      <AccordionItem value="category">
        <AccordionTrigger>Category</AccordionTrigger>
        <AccordionContent>
          <ul className="space-y-3">
            {categories.map((c) => (
              <li key={c.slug}>
                <label className="flex cursor-pointer items-center gap-3 text-foreground">
                  <Checkbox
                    checked={filters.categories.includes(c.slug)}
                    onCheckedChange={() => onChange({ categories: toggle<CategorySlug>(filters.categories, c.slug) })}
                  />
                  <span className="flex-1">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{counts[c.slug]}</span>
                </label>
              </li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="price">
        <AccordionTrigger>Price</AccordionTrigger>
        <AccordionContent>
          <PriceFilter filters={filters} onChange={onChange} />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="size">
        <AccordionTrigger>Size</AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4">
            {sizeGroups.map((g) => (
              <div key={g.label}>
                <p className="mb-2 text-xs text-muted-foreground">{g.label}</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label={`${g.label} sizes`}>
                  {g.sizes.map((s) => {
                    const on = filters.sizes.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={on}
                        onClick={() => onChange({ sizes: toggle(filters.sizes, s) })}
                        className={cn("h-9 min-w-11 rounded-full border px-3 text-xs font-medium text-foreground transition", on ? "border-foreground bg-foreground text-background" : "hover:border-foreground")}
                      >
                        {s.replace("UK ", "")}
                        {s.startsWith("UK") ? <span className="sr-only"> UK</span> : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="color">
        <AccordionTrigger>Colour</AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-6 gap-3" role="group" aria-label="Colours">
            {allColors.map((c) => {
              const on = filters.colors.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={on}
                  title={c.name}
                  onClick={() => onChange({ colors: toggle(filters.colors, c.name) })}
                  className={cn("grid size-8 place-items-center rounded-full ring-1 ring-foreground/15 ring-offset-2 ring-offset-surface transition hover:scale-110", on && "ring-2 ring-foreground")}
                  style={{ background: c.hex }}
                >
                  {on ? <Check className="size-3.5 text-white mix-blend-difference" aria-hidden /> : null}
                  <span className="sr-only">{c.name}</span>
                </button>
              );
            })}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="rating">
        <AccordionTrigger>Rating</AccordionTrigger>
        <AccordionContent>
          <div className="flex flex-col gap-2" role="radiogroup" aria-label="Minimum rating">
            {[4.5, 4, 0].map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={filters.rating === r}
                onClick={() => onChange({ rating: r })}
                className={cn("flex items-center gap-3 rounded-md px-2 py-1.5 text-left text-foreground transition hover:bg-muted", filters.rating === r && "bg-muted font-semibold")}
              >
                <span className={cn("grid size-4 place-items-center rounded-full border", filters.rating === r && "border-foreground")}>
                  {filters.rating === r ? <span className="size-2 rounded-full bg-foreground" /> : null}
                </span>
                {r ? (
                  <span className="flex items-center gap-1">
                    <Star className="size-3.5 fill-accent text-accent" aria-hidden /> {r}+ stars
                  </span>
                ) : (
                  "Any rating"
                )}
              </button>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="availability">
        <AccordionTrigger>Availability</AccordionTrigger>
        <AccordionContent className="space-y-3">
          <label className="flex cursor-pointer items-center gap-3 text-foreground">
            <Checkbox checked={filters.inStock} onCheckedChange={(v) => onChange({ inStock: v === true })} />
            In stock only
          </label>
          <label className="flex cursor-pointer items-center gap-3 text-foreground">
            <Checkbox checked={filters.sale} onCheckedChange={(v) => onChange({ sale: v === true })} />
            On sale
          </label>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function ActiveChips({ filters, onChange, onClear }: Props & { onClear: () => void }) {
  const chips: { label: string; remove: () => void }[] = [
    ...filters.categories.map((c) => ({ label: categories.find((x) => x.slug === c)?.name ?? c, remove: () => onChange({ categories: filters.categories.filter((x) => x !== c) }) })),
    ...filters.sizes.map((s) => ({ label: `Size ${s}`, remove: () => onChange({ sizes: filters.sizes.filter((x) => x !== s) }) })),
    ...filters.colors.map((c) => ({ label: c, remove: () => onChange({ colors: filters.colors.filter((x) => x !== c) }) })),
  ];
  if (filters.min !== PRICE_MIN || filters.max !== PRICE_MAX)
    chips.push({ label: `${formatPrice(filters.min)} – ${formatPrice(filters.max)}`, remove: () => onChange({ min: PRICE_MIN, max: PRICE_MAX }) });
  if (filters.rating) chips.push({ label: `${filters.rating}+ stars`, remove: () => onChange({ rating: 0 }) });
  if (filters.inStock) chips.push({ label: "In stock", remove: () => onChange({ inStock: false }) });
  if (filters.sale) chips.push({ label: "On sale", remove: () => onChange({ sale: false }) });
  if (filters.q) chips.push({ label: `“${filters.q}”`, remove: () => onChange({ q: "" }) });
  if (!chips.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((c) => (
        <button
          key={c.label}
          type="button"
          onClick={c.remove}
          className="group inline-flex items-center gap-1.5 rounded-full bg-muted py-1.5 pl-3.5 pr-2.5 text-xs font-semibold transition hover:bg-foreground hover:text-background"
          aria-label={`Remove filter ${c.label}`}
        >
          {c.label}
          <X className="size-3.5" aria-hidden />
        </button>
      ))}
      <button type="button" onClick={onClear} className="px-2 text-xs font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground">
        Clear all
      </button>
    </div>
  );
}
