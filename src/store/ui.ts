"use client";

import { create } from "zustand";

export type Flyer = { id: number; src: string; from: { x: number; y: number; w: number; h: number }; to: { x: number; y: number } };

function cartTarget() {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]"));
  const visible = els.map((e) => e.getBoundingClientRect()).find((r) => r.width > 0 && r.bottom > 0);
  return visible ? { x: visible.left + visible.width / 2 - 14, y: visible.top + visible.height / 2 - 14 } : null;
}

type UIState = {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickViewSlug: string | null;
  flyers: Flyer[];
  cartBump: number;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  openQuickView: (slug: string | null) => void;
  fly: (src: string, el: Element | null) => void;
  landFlyer: (id: number) => void;
};

let flyerId = 0;

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  quickViewSlug: null,
  flyers: [],
  cartBump: 0,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  openQuickView: (quickViewSlug) => set({ quickViewSlug }),
  fly: (src, el) => {
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set((s) => ({ cartBump: s.cartBump + 1 }));
      return;
    }
    const to = cartTarget();
    if (!to) {
      set((s) => ({ cartBump: s.cartBump + 1 }));
      return;
    }
    const r = el.getBoundingClientRect();
    const size = Math.min(r.width, r.height, 220);
    set((s) => ({
      flyers: [
        ...s.flyers,
        { id: ++flyerId, src, from: { x: r.left + r.width / 2 - size / 2, y: r.top + r.height / 2 - size / 2, w: size, h: size }, to },
      ],
    }));
  },
  landFlyer: (id) => set((s) => ({ flyers: s.flyers.filter((f) => f.id !== id), cartBump: s.cartBump + 1 })),
}));
