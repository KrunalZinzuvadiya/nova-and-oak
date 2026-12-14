"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useUI } from "@/store/ui";

// Overlays are code-split and only mounted after first use, keeping initial JS small.
const SearchPalette = dynamic(() => import("./search-palette").then((m) => m.SearchPalette), { ssr: false });
const CartDrawer = dynamic(() => import("./cart-drawer").then((m) => m.CartDrawer), { ssr: false });
const MobileMenu = dynamic(() => import("./mobile-menu").then((m) => m.MobileMenu), { ssr: false });
const QuickView = dynamic(() => import("@/components/shop/quick-view").then((m) => m.QuickView), { ssr: false });

export function Overlays() {
  const { searchOpen, cartOpen, menuOpen, quickViewSlug } = useUI();
  const [seen, setSeen] = useState({ search: false, cart: false, menu: false, quick: false });
  const next = { search: seen.search || searchOpen, cart: seen.cart || cartOpen, menu: seen.menu || menuOpen, quick: seen.quick || !!quickViewSlug };
  if (next.search !== seen.search || next.cart !== seen.cart || next.menu !== seen.menu || next.quick !== seen.quick) setSeen(next);

  // ⌘K / Ctrl+K / "/" opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        const ui = useUI.getState();
        ui.setSearchOpen(!ui.searchOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {next.search ? <SearchPalette /> : null}
      {next.cart ? <CartDrawer /> : null}
      {next.menu ? <MobileMenu /> : null}
      {next.quick ? <QuickView /> : null}
    </>
  );
}
