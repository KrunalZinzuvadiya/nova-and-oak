"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, List, SearchX, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { categoryBySlug } from "@/data/categories";
import { products } from "@/data/products";
import { applyFilters, countActiveFilters, defaultFilters, filtersToParams, parseFilters, sortOptions, type Filters, type SortKey } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { ActiveChips, FilterPanel } from "./filters";
import { ProductCard } from "./product-card";

const PAGE = 12;

function ResultsGrid({ items, layout }: { items: typeof products; layout: "grid" | "list" }) {
  const [visible, setVisible] = useState(PAGE);
  const sentinel = useRef<HTMLDivElement>(null);
  const shown = items.slice(0, visible);
  const hasMore = visible < items.length;

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) setVisible((v) => v + PAGE);
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore]);

  return (
    <>
      <ul className={cn(layout === "grid" ? "grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 md:gap-y-14 lg:grid-cols-3" : "space-y-10")}>
        <AnimatePresence initial={false}>
          {shown.map((p, i) => (
            <motion.li
              key={p.id}
              layout="position"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % PAGE) * 0.03 }}
            >
              <ProductCard product={p} layout={layout} priority={i < 3} sizes={layout === "list" ? "(min-width:640px) 30vw, 40vw" : "(min-width:1024px) 26vw, 50vw"} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {hasMore ? (
        <>
          <div ref={sentinel} className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-3" aria-hidden>
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <div className="hidden lg:block">
              <ProductCardSkeleton />
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Showing {shown.length} of {items.length}
            </p>
            <Button variant="outline" onClick={() => setVisible((v) => v + PAGE)}>
              Load more
            </Button>
          </div>
        </>
      ) : items.length > PAGE ? (
        <p className="mt-14 text-center text-sm text-muted-foreground">You&apos;ve seen all {items.length} pieces.</p>
      ) : null}
    </>
  );
}

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sidebar, setSidebar] = useState(true);

  const filters = useMemo(() => parseFilters(new URLSearchParams(params.toString())), [params]);
  const results = useMemo(() => applyFilters(products, filters), [filters]);
  const active = countActiveFilters(filters);

  const update = (patch: Partial<Filters>) => {
    const next = filtersToParams({ ...filters, ...patch }).toString();
    startTransition(() => router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false }));
  };
  const clear = () => update({ ...defaultFilters, sort: filters.sort });

  const singleCat = filters.categories.length === 1 ? categoryBySlug[filters.categories[0]!] : null;
  const title = filters.q ? `Results for “${filters.q}”` : singleCat ? singleCat.name : filters.sale ? "The Sale" : "Shop all";
  const blurb = filters.q
    ? `${results.length} ${results.length === 1 ? "piece matches" : "pieces match"} your search.`
    : singleCat?.blurb ?? (filters.sale ? "Considered pieces, quietly reduced. While they last." : "Everything we make — from linen shirts to hand-thrown vases.");

  return (
    <div className="pt-16 md:pt-20">
      {/* Collection header */}
      <header className="relative overflow-hidden border-b">
        {singleCat ? (
          <div className="absolute inset-0" aria-hidden>
            <Image src={singleCat.image.src} alt="" fill priority sizes="100vw" className="object-cover opacity-20 dark:opacity-15" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          </div>
        ) : null}
        <div className="container-x relative py-14 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
            <ol className="flex gap-2">
              <li>
                <Link href="/" className="hover:text-foreground">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <h1 className="text-5xl leading-none md:text-8xl">{title}</h1>
          <p className="mt-5 max-w-lg text-muted-foreground md:text-lg">{blurb}</p>
        </div>
      </header>

      {/* Toolbar */}
      <div className="sticky top-16 z-30 border-b bg-background/90 backdrop-blur-xl transition-[top] duration-300 md:top-20 [[data-header-hidden=true]_&]:top-0">
        <div className="container-x flex h-14 items-center justify-between gap-3 md:h-16">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold lg:hidden"
            >
              <SlidersHorizontal className="size-4" aria-hidden /> Filters{active ? ` (${active})` : ""}
            </button>
            <button
              type="button"
              onClick={() => setSidebar((s) => !s)}
              aria-expanded={sidebar}
              aria-controls="filter-sidebar"
              className="hidden h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition hover:border-foreground lg:inline-flex"
            >
              <SlidersHorizontal className="size-4" aria-hidden /> {sidebar ? "Hide filters" : "Show filters"}
              {active ? <span className="grid size-5 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground">{active}</span> : null}
            </button>
            <p className="hidden text-sm text-muted-foreground sm:block" aria-live="polite">
              {results.length} {results.length === 1 ? "product" : "products"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="sr-only">Sort by</label>
            <select
              id="sort"
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value as SortKey })}
              className="h-10 cursor-pointer appearance-none rounded-full border bg-transparent bg-[length:12px] bg-[right_14px_center] bg-no-repeat pl-4 pr-9 text-sm font-semibold outline-none transition hover:border-foreground"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <div className="hidden rounded-full border p-1 sm:flex" role="group" aria-label="Layout">
              {(["grid", "list"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLayout(l)}
                  aria-pressed={layout === l}
                  aria-label={l === "grid" ? "Grid view" : "List view"}
                  className={cn("grid size-8 place-items-center rounded-full transition", layout === l ? "bg-foreground text-background" : "hover:bg-muted")}
                >
                  {l === "grid" ? <LayoutGrid className="size-4" aria-hidden /> : <List className="size-4" aria-hidden />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-x flex gap-12 py-8 md:py-12">
        <AnimatePresence initial={false}>
          {sidebar ? (
            <motion.aside
              id="filter-sidebar"
              aria-label="Filters"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 260 }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="hidden shrink-0 overflow-clip lg:block"
            >
              <div className="no-scrollbar sticky top-40 max-h-[calc(100dvh-11rem)] w-[260px] overflow-y-auto overscroll-contain pb-10 transition-[top,max-height] duration-300 [[data-header-hidden=true]_&]:top-20 [[data-header-hidden=true]_&]:max-h-[calc(100dvh-6rem)]" data-lenis-prevent>
                <FilterPanel filters={filters} onChange={update} />
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>

        <section className={cn("min-w-0 flex-1 transition-opacity", pending && "opacity-60")} aria-labelledby="results-heading">
          <h2 id="results-heading" className="sr-only">
            {results.length} products
          </h2>
          <div className="mb-8 empty:hidden">
            <ActiveChips filters={filters} onChange={update} onClear={clear} />
          </div>
          {results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No matches — yet."
              action={
                <Button onClick={clear} variant="primary">
                  Clear all filters
                </Button>
              }
            >
              Try removing a filter or two. Our collections are small by design, so narrow searches can come up empty.
            </EmptyState>
          ) : (
            <ResultsGrid key={params.toString() + layout} items={results} layout={layout} />
          )}
        </section>
      </div>

      <BottomSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Filter & sort"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={clear} disabled={!active}>
              Clear
            </Button>
            <Button className="flex-[2]" onClick={() => setSheetOpen(false)}>
              Show {results.length} results
            </Button>
          </div>
        }
      >
        <FilterPanel filters={filters} onChange={update} />
      </BottomSheet>
    </div>
  );
}

export function ShopSkeleton() {
  return (
    <div className="pt-16 md:pt-20" aria-busy="true" aria-label="Loading products">
      <div className="container-x border-b py-14 md:py-24">
        <div className="skeleton h-16 w-2/3 max-w-md rounded-md md:h-24" />
        <div className="skeleton mt-5 h-5 w-80 max-w-full rounded-md" />
      </div>
      <div className="container-x grid grid-cols-2 gap-6 py-12 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
