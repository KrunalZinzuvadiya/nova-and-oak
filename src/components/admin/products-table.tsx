"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Pencil, Plus, RotateCcw, Search, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { categories } from "@/data/categories";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import { useStoreHydrated } from "@/store/hydration";
import { ProductForm } from "./product-form";
import { PageTitle } from "./shell";

type SortKey = "name" | "price" | "stock" | "rating";
const PAGE = 10;

export function ProductsTable() {
  const hydrated = useStoreHydrated(useAdmin);
  const { products, remove, reset } = useAdmin();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "name", dir: 1 });
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const rows = products
    .filter((p) => cat === "all" || p.category === cat)
    .filter((p) => !q || `${p.name} ${p.subcategory} ${p.id}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      return (typeof av === "string" ? av.localeCompare(bv as string) : (av as number) - (bv as number)) * sort.dir;
    });
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const current = Math.min(page, pages - 1);
  const shown = rows.slice(current * PAGE, current * PAGE + PAGE);

  const sortBy = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : 1 }));
  const sortHeader = (k: SortKey, label: string, right?: boolean) => (
    <th key={k} scope="col" className={cn("px-4 py-3 font-semibold", right && "text-right")} aria-sort={sort.key === k ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button type="button" onClick={() => sortBy(k)} className={cn("inline-flex items-center gap-1 uppercase tracking-wider hover:text-foreground", right && "flex-row-reverse")}>
        {label}
        {sort.key === k ? sort.dir === 1 ? <ArrowUp className="size-3" aria-hidden /> : <ArrowDown className="size-3" aria-hidden /> : <ArrowUpDown className="size-3 opacity-40" aria-hidden />}
      </button>
    </th>
  );

  return (
    <div className="mx-auto max-w-7xl">
      <PageTitle
        title="Products"
        description={`${products.length} products in catalogue`}
        action={
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => { reset(); toast("Catalogue reset to demo data"); }}>
              <RotateCcw aria-hidden /> Reset
            </Button>
            <Button size="sm" onClick={() => setEditing("new")}>
              <Plus aria-hidden /> Add product
            </Button>
          </div>
        }
      />
      <div className="overflow-hidden rounded-xl border bg-surface">
        <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative md:w-80">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <label htmlFor="prod-search" className="sr-only">Search products</label>
            <input
              id="prod-search"
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(0); }}
              placeholder="Search by name, type or ID"
              className="h-10 w-full rounded-full border bg-background pl-9 pr-4 text-sm outline-none focus:border-foreground"
            />
          </div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto" role="group" aria-label="Filter by category">
            {[{ slug: "all", name: "All" }, ...categories].map((c) => (
              <button key={c.slug} type="button" aria-pressed={cat === c.slug} onClick={() => { setCat(c.slug); setPage(0); }} className={cn("whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition", cat === c.slug ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted")}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <caption className="sr-only">Product catalogue, sortable</caption>
            <thead className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
              <tr>
                {sortHeader("name", "Product")}
                <th scope="col" className="px-4 py-3 font-semibold uppercase tracking-wider">Category</th>
                {sortHeader("price", "Price", true)}
                {sortHeader("stock", "Stock", true)}
                {sortHeader("rating", "Rating", true)}
                <th scope="col" className="px-4 py-3 text-right font-semibold uppercase tracking-wider">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {!hydrated
                ? Array.from({ length: 6 }, (_, i) => (
                    <tr key={i}>
                      <td colSpan={6} className="px-4 py-3">
                        <Skeleton className="h-10 w-full" />
                      </td>
                    </tr>
                  ))
                : shown.map((p) => (
                    <tr key={p.id} className="transition hover:bg-muted/40">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-muted">
                            {p.images[0] ? <Image src={p.images[0].src} alt="" fill sizes="44px" className="object-cover" /> : null}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-medium">{p.name}</span>
                            <span className="font-mono text-xs text-muted-foreground">{p.id.toUpperCase()}</span>
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {categories.find((c) => c.slug === p.category)?.name} · {p.subcategory}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">{formatPrice(p.price)}</td>
                      <td className="px-4 py-3 text-right">
                        {p.stock === 0 ? <Badge variant="danger">Out</Badge> : p.stock <= 6 ? <Badge variant="warning">{p.stock} low</Badge> : <span className="tabular-nums">{p.stock}</span>}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">{p.rating ? p.rating.toFixed(1) : "—"}</td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button type="button" onClick={() => setEditing(p)} className="grid size-8 place-items-center rounded-full hover:bg-muted" aria-label={`Edit ${p.name}`}>
                            <Pencil className="size-4" aria-hidden />
                          </button>
                          <button type="button" onClick={() => setDeleting(p)} className="grid size-8 place-items-center rounded-full text-danger hover:bg-danger/10" aria-label={`Delete ${p.name}`}>
                            <Trash2 className="size-4" aria-hidden />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              {hydrated && shown.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                    No products match “{q}”.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t px-4 py-3 text-sm">
          <p className="text-muted-foreground">
            {rows.length ? `${current * PAGE + 1}–${Math.min(rows.length, current * PAGE + PAGE)} of ${rows.length}` : "0 results"}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPage(current - 1)} disabled={current === 0} className="grid size-8 place-items-center rounded-full border disabled:opacity-30" aria-label="Previous page">
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <span className="tabular-nums">
              {current + 1} / {pages}
            </span>
            <button type="button" onClick={() => setPage(current + 1)} disabled={current >= pages - 1} className="grid size-8 place-items-center rounded-full border disabled:opacity-30" aria-label="Next page">
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <Sheet open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <SheetContent className="max-w-xl">
          <SheetHeader title={editing === "new" ? "Add product" : "Edit product"} description="Changes are stored in this browser (demo)." />
          {editing ? <ProductForm key={editing === "new" ? "new" : editing.id} product={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} /> : null}
        </SheetContent>
      </Sheet>

      <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent className="max-w-md">
          <DialogTitle>Delete product?</DialogTitle>
          <DialogDescription className="mt-2">“{deleting?.name}” will be removed from the admin catalogue. You can restore everything with Reset.</DialogDescription>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button
              className="bg-danger text-white hover:bg-danger/90 hover:text-white"
              onClick={() => {
                if (deleting) {
                  remove(deleting.id);
                  toast("Product deleted", { description: deleting.name });
                }
                setDeleting(null);
              }}
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
