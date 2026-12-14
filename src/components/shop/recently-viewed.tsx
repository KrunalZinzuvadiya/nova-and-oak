"use client";

import { getProductById } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { useRecent } from "@/store/recent";
import { ProductRail } from "./product-rail";

export function RecentlyViewed({ excludeId, title = "Recently viewed" }: { excludeId?: string; title?: string }) {
  const viewed = useRecent((s) => s.viewed);
  const items = viewed
    .filter((id) => id !== excludeId)
    .map(getProductById)
    .filter((p): p is Product => !!p);
  if (items.length === 0) return null;
  return (
    <section className="py-16 md:py-24" aria-labelledby="recent-heading">
      <div className="container-x mb-10">
        <h2 id="recent-heading" className="text-4xl md:text-5xl">
          {title}
        </h2>
      </div>
      <ProductRail products={items} label={title} />
    </section>
  );
}
