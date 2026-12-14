"use client";

import { motion } from "framer-motion";
import { Heart, Home, LayoutGrid, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { computeTotals, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";
import { CountBadge } from "./count-badge";

/** App-like bottom tab bar for mobile. */
export function BottomNav() {
  const pathname = usePathname();
  const count = useCart((s) => computeTotals(s.lines, null).count);
  const wish = useWishlist((s) => s.ids.length);
  const { setSearchOpen, setCartOpen, cartBump } = useUI();

  const items = [
    { href: "/", label: "Home", icon: Home, active: pathname === "/" },
    { href: "/shop", label: "Shop", icon: LayoutGrid, active: pathname.startsWith("/shop") || pathname.startsWith("/product") },
    { label: "Search", icon: Search, onClick: () => setSearchOpen(true) },
    { href: "/wishlist", label: "Saved", icon: Heart, active: pathname === "/wishlist", badge: wish },
    { label: "Bag", icon: ShoppingBag, onClick: () => setCartOpen(true), badge: count, cartTarget: true },
  ];

  return (
    <nav
      aria-label="Mobile tab bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, icon: Icon, active, onClick, badge, cartTarget }) => {
          const inner = (
            <>
              {active ? <motion.span layoutId="tab-dot" className="absolute top-0 h-[2px] w-8 rounded-full bg-accent" /> : null}
              <motion.span key={cartTarget ? cartBump : 0} animate={cartTarget && cartBump ? { scale: [1, 1.3, 0.9, 1] } : undefined} transition={{ duration: 0.5 }} className="relative">
                <Icon className="size-5" strokeWidth={active ? 2.2 : 1.6} aria-hidden />
                {badge ? <CountBadge count={badge} /> : null}
              </motion.span>
              <span>{label}</span>
            </>
          );
          const cls = cn("relative flex h-16 w-full flex-col items-center justify-center gap-1 text-[10px] font-semibold tracking-wide", active ? "text-foreground" : "text-muted-foreground");
          return (
            <li key={label}>
              {href ? (
                <Link href={href} className={cls} aria-current={active ? "page" : undefined}>
                  {inner}
                </Link>
              ) : (
                <button type="button" onClick={onClick} className={cls} data-cart-target={cartTarget || undefined} aria-label={cartTarget ? `Open bag, ${count} items` : undefined}>
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
