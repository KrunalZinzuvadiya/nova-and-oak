"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Share2, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { getProductById } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { useStoreHydrated } from "@/store/hydration";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";
import { ProductCard } from "./product-card";
import { RecentlyViewed } from "./recently-viewed";
import { useAddToCart } from "./use-add-to-cart";

export function WishlistView() {
  const hydrated = useStoreHydrated(useWishlist);
  const ids = useWishlist((s) => s.ids);
  const remove = useWishlist((s) => s.remove);
  const openQuickView = useUI((s) => s.openQuickView);
  const addToCart = useAddToCart();
  const items = ids.map(getProductById).filter((p): p is Product => !!p);

  const moveToBag = (p: Product) => {
    if (p.sizes.length > 1 || p.colors.length > 1) {
      openQuickView(p.slug);
      return;
    }
    addToCart(p, { color: p.colors[0]?.name, size: p.sizes[0] }, document.getElementById(`wish-${p.id}`));
    remove(p.id);
  };

  const share = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/wishlist`);
    toast.success("Wishlist link copied", { description: "Saved items live in this browser for the demo." });
  };

  return (
    <div className="pt-24 md:pt-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3">Saved for later</p>
            <h1 className="text-5xl md:text-7xl">
              Wishlist {hydrated && items.length ? <span className="align-top font-sans text-lg text-muted-foreground">({items.length})</span> : null}
            </h1>
          </div>
          {hydrated && items.length ? (
            <Button variant="outline" onClick={share}>
              <Share2 aria-hidden /> Share list
            </Button>
          ) : null}
        </div>

        {!hydrated ? (
          <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Nothing saved yet"
            action={
              <Button asChild size="lg">
                <Link href="/shop">
                  Find something you love <ArrowRight aria-hidden />
                </Link>
              </Button>
            }
          >
            Tap the heart on any piece to keep it here. Your wishlist is saved on this device.
          </EmptyState>
        ) : (
          <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            <AnimatePresence>
              {items.map((p) => (
                <motion.li key={p.id} id={`wish-${p.id}`} layout exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}>
                  <ProductCard product={p} />
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => moveToBag(p)} disabled={p.stock <= 0}>
                      <ShoppingBag aria-hidden /> {p.stock <= 0 ? "Sold out" : "Move to bag"}
                    </Button>
                    <Button size="icon-sm" variant="outline" className="size-9" onClick={() => remove(p.id)} aria-label={`Remove ${p.name} from wishlist`}>
                      <X aria-hidden />
                    </Button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
      <RecentlyViewed />
    </div>
  );
}
