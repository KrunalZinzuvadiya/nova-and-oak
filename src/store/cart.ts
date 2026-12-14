"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { brand } from "@/config/brand";
import type { CartLine } from "@/lib/types";

type AddInput = Omit<CartLine, "key" | "quantity"> & { quantity?: number };

type CartState = {
  lines: CartLine[];
  coupon: string | null;
  add: (item: AddInput) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => CartLine | undefined;
  restore: (line: CartLine, index: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clear: () => void;
};

export const lineKey = (productId: string, color?: string, size?: string) => [productId, color ?? "-", size ?? "-"].join("|");

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      coupon: null,
      add: ({ quantity = 1, ...item }) =>
        set((s) => {
          const key = lineKey(item.productId, item.color, item.size);
          const existing = s.lines.find((l) => l.key === key);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.key === key ? { ...l, quantity: Math.min(l.maxQuantity, l.quantity + quantity) } : l,
              ),
            };
          }
          return { lines: [{ ...item, key, quantity: Math.min(item.maxQuantity, quantity) }, ...s.lines] };
        }),
      setQuantity: (key, quantity) =>
        set((s) => ({
          lines: s.lines.map((l) => (l.key === key ? { ...l, quantity: Math.max(1, Math.min(l.maxQuantity, quantity)) } : l)),
        })),
      remove: (key) => {
        const line = get().lines.find((l) => l.key === key);
        set((s) => ({ lines: s.lines.filter((l) => l.key !== key) }));
        return line;
      },
      restore: (line, index) =>
        set((s) => {
          if (s.lines.some((l) => l.key === line.key)) return s;
          const lines = [...s.lines];
          lines.splice(Math.min(index, lines.length), 0, line);
          return { lines };
        }),
      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        if (brand.commerce.coupons[normalized] === undefined) return false;
        set({ coupon: normalized });
        return true;
      },
      removeCoupon: () => set({ coupon: null }),
      clear: () => set({ lines: [], coupon: null }),
    }),
    { name: "noa-cart", skipHydration: true },
  ),
);

export type CartTotals = {
  count: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
};

/** Pure totals calculation (prices are tax-inclusive base; tax shown on top for demo clarity). */
export function computeTotals(lines: CartLine[], coupon: string | null): CartTotals {
  const { freeShippingThreshold, shippingFee, taxRate, coupons } = brand.commerce;
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((n, l) => n + l.price * l.quantity, 0);
  const discount = coupon ? Math.round(subtotal * (coupons[coupon] ?? 0)) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = count === 0 || afterDiscount >= freeShippingThreshold ? 0 : shippingFee;
  const tax = Math.round(afterDiscount * taxRate);
  return {
    count,
    subtotal,
    discount,
    shipping,
    tax,
    total: afterDiscount + shipping + tax,
    freeShippingRemaining: Math.max(0, freeShippingThreshold - afterDiscount),
    freeShippingProgress: Math.min(1, afterDiscount / freeShippingThreshold),
  };
}
