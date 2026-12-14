"use client";

import { Command } from "cmdk";
import { Dialog as D } from "radix-ui";
import { ArrowUpRight, Clock, CornerDownLeft, Search, SearchX, TrendingUp, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DialogOverlay } from "@/components/ui/dialog";
import { categories } from "@/data/categories";
import { getBestsellers, searchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { useRecent } from "@/store/recent";
import { useUI } from "@/store/ui";

const trending = ["linen", "boots", "candle", "watch", "dress", "rug"];

const itemCls =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm outline-none transition data-[selected=true]:bg-muted";
const groupCls =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:text-[0.65rem] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-muted-foreground";

export function SearchPalette() {
  const open = useUI((s) => s.searchOpen);
  const setOpen = useUI((s) => s.setSearchOpen);
  const { searches, addSearch, clearSearches } = useRecent();
  const [query, setQuery] = useState("");
  const router = useRouter();
  const results = searchProducts(query, 8);
  const suggestions = getBestsellers(4);

  const go = (href: string, term?: string) => {
    if (term) addSearch(term);
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const showAll = () => go(`/shop?q=${encodeURIComponent(query.trim())}`, query);

  return (
    <D.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setQuery("");
      }}
    >
      <D.Portal>
        <DialogOverlay />
        <D.Content
          data-lenis-prevent
          className="anim-overlay fixed inset-x-0 top-[5vh] z-50 mx-auto flex max-h-[80dvh] w-[calc(100%-1.5rem)] max-w-2xl flex-col overflow-hidden rounded-2xl bg-surface shadow-2xl md:top-[12vh]"
        >
          <D.Title className="sr-only">Search products</D.Title>
          <D.Description className="sr-only">Type to search the catalogue. Use arrow keys to navigate results.</D.Description>
          <Command shouldFilter={false} loop label="Search products" className="flex min-h-0 flex-col">
            <div className="flex items-center gap-3 border-b px-5">
              <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
              <Command.Input
                value={query}
                onValueChange={setQuery}
                placeholder="Search linen, boots, candles…"
                className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground/70"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && query.trim() && results.length === 0) showAll();
                }}
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} className="grid size-8 place-items-center rounded-full hover:bg-muted" aria-label="Clear search">
                  <X className="size-4" aria-hidden />
                </button>
              ) : (
                <kbd className="hidden rounded-md border px-2 py-1 text-[10px] font-semibold text-muted-foreground sm:block">ESC</kbd>
              )}
            </div>
            <Command.List className="min-h-0 flex-1 overflow-y-auto p-2">
              {query.trim() ? (
                results.length ? (
                  <Command.Group heading={`Products (${results.length})`} className={groupCls}>
                    {results.map((p) => (
                      <Command.Item key={p.id} value={p.slug} onSelect={() => go(`/product/${p.slug}`, query)} className={itemCls}>
                        <span className="relative size-12 shrink-0 overflow-hidden rounded-md bg-muted">
                          <Image src={p.images[0]!.src} alt="" fill sizes="48px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{p.name}</span>
                          <span className="block text-xs text-muted-foreground">{p.subcategory}</span>
                        </span>
                        <span className="text-sm font-semibold tabular-nums">{formatPrice(p.price)}</span>
                      </Command.Item>
                    ))}
                    <Command.Item value="__all" onSelect={showAll} className={itemCls}>
                      <Search className="size-4 text-muted-foreground" aria-hidden />
                      <span className="flex-1">
                        See all results for <strong>“{query.trim()}”</strong>
                      </span>
                      <CornerDownLeft className="size-4 text-muted-foreground" aria-hidden />
                    </Command.Item>
                  </Command.Group>
                ) : (
                  <div className="flex flex-col items-center px-6 py-14 text-center">
                    <SearchX className="size-10 text-accent" strokeWidth={1.25} aria-hidden />
                    <p className="mt-4 font-display text-2xl">Nothing for “{query.trim()}”</p>
                    <p className="mt-2 max-w-xs text-sm text-muted-foreground">Check the spelling or try a broader term like “shirt”, “lamp” or “leather”.</p>
                  </div>
                )
              ) : (
                <>
                  {searches.length ? (
                    <Command.Group
                      heading="Recent searches"
                      className={groupCls}
                    >
                      {searches.map((s) => (
                        <Command.Item key={s} value={`recent-${s}`} onSelect={() => setQuery(s)} className={itemCls}>
                          <Clock className="size-4 text-muted-foreground" aria-hidden />
                          <span className="flex-1">{s}</span>
                        </Command.Item>
                      ))}
                      <Command.Item value="__clear" onSelect={clearSearches} className={`${itemCls} text-xs text-muted-foreground`}>
                        Clear recent searches
                      </Command.Item>
                    </Command.Group>
                  ) : null}
                  <Command.Group heading="Trending" className={groupCls}>
                    <div className="flex flex-wrap gap-2 px-3 pb-2">
                      {trending.map((t) => (
                        <Command.Item key={t} value={`trend-${t}`} onSelect={() => setQuery(t)} className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm outline-none transition data-[selected=true]:border-foreground data-[selected=true]:bg-foreground data-[selected=true]:text-background">
                          <TrendingUp className="size-3.5" aria-hidden />
                          {t}
                        </Command.Item>
                      ))}
                    </div>
                  </Command.Group>
                  <Command.Group heading="Categories" className={groupCls}>
                    {categories.map((c) => (
                      <Command.Item key={c.slug} value={`cat-${c.slug}`} onSelect={() => go(`/shop?category=${c.slug}`)} className={itemCls}>
                        <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                        <span className="flex-1">{c.name}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                  <Command.Group heading="Bestsellers" className={groupCls}>
                    {suggestions.map((p) => (
                      <Command.Item key={p.id} value={`best-${p.slug}`} onSelect={() => go(`/product/${p.slug}`)} className={itemCls}>
                        <span className="relative size-10 shrink-0 overflow-hidden rounded-md bg-muted">
                          <Image src={p.images[0]!.src} alt="" fill sizes="40px" className="object-cover" />
                        </span>
                        <span className="flex-1 truncate">{p.name}</span>
                        <span className="text-xs text-muted-foreground tabular-nums">{formatPrice(p.price)}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                </>
              )}
            </Command.List>
            <div className="hidden items-center gap-4 border-t px-5 py-3 text-[11px] text-muted-foreground sm:flex">
              <span><kbd className="font-semibold">↑↓</kbd> navigate</span>
              <span><kbd className="font-semibold">↵</kbd> open</span>
              <span><kbd className="font-semibold">⌘K</kbd> toggle</span>
            </div>
          </Command>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
