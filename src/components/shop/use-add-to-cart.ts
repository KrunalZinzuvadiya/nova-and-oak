"use client";

import { useCallback } from "react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

export function useAddToCart() {
  const add = useCart((s) => s.add);
  const fly = useUI((s) => s.fly);
  const setCartOpen = useUI((s) => s.setCartOpen);

  return useCallback(
    (product: Product, opts: { color?: string; size?: string; quantity?: number } = {}, source?: Element | null) => {
      if (product.stock <= 0) return;
      const image = product.images[0]!.src;
      const size = opts.size === "One size" ? undefined : opts.size;
      add({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image,
        price: product.price,
        color: opts.color,
        size,
        quantity: opts.quantity ?? 1,
        maxQuantity: Math.min(product.stock, 10),
      });
      fly(image, source ?? null);
      toast.success(`${product.name} added to your bag`, {
        description: [opts.color, size].filter(Boolean).join(" · ") || undefined,
        action: { label: "View bag", onClick: () => setCartOpen(true) },
      });
    },
    [add, fly, setCartOpen],
  );
}
