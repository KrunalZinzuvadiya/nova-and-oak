"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products as seedProducts } from "@/data/products";
import type { Product } from "@/lib/types";

type AdminState = {
  products: Product[];
  upsert: (p: Product) => void;
  remove: (id: string) => void;
  reset: () => void;
};

/** Admin sandbox: edits live in localStorage only. */
export const useAdmin = create<AdminState>()(
  persist(
    (set) => ({
      products: seedProducts,
      upsert: (p) =>
        set((s) => {
          const exists = s.products.some((x) => x.id === p.id);
          return { products: exists ? s.products.map((x) => (x.id === p.id ? p : x)) : [p, ...s.products] };
        }),
      remove: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      reset: () => set({ products: seedProducts }),
    }),
    { name: "noa-admin", skipHydration: true },
  ),
);
