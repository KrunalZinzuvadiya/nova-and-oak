"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { brand } from "@/config/brand";
import { categories } from "@/data/categories";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { computeTotals, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";
import { CountBadge } from "./count-badge";
import { Logo } from "./logo";
import { mainNav } from "./nav-data";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    const hide = y > 400 && y > prev && !megaOpen;
    setHidden(hide);
    // lets sticky page toolbars slide up into the space the header leaves
    document.documentElement.dataset.headerHidden = hide ? "true" : "false";
  });

  const count = useCart((s) => computeTotals(s.lines, null).count);
  const wishCount = useWishlist((s) => s.ids.length);
  const { setCartOpen, setSearchOpen, setMenuOpen, cartBump } = useUI();
  const transparent = isHome && !scrolled && !megaOpen;

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.45, ease }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-500",
        transparent ? "text-white" : "border-b border-border/60 bg-background/85 text-foreground backdrop-blur-xl",
      )}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
        <div className="flex flex-1 items-center gap-1">
          <button
            type="button"
            className="-ml-2 grid size-10 place-items-center rounded-full lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" aria-hidden />
          </button>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.8rem] font-semibold uppercase tracking-[0.14em]">
              <li>
                <button
                  type="button"
                  className="link-underline py-2 uppercase tracking-[0.14em]"
                  aria-expanded={megaOpen}
                  aria-controls="mega-menu"
                  onClick={() => setMegaOpen((o) => !o)}
                  onMouseEnter={() => setMegaOpen(true)}
                >
                  Shop
                </button>
              </li>
              {mainNav.slice(1, 3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline py-2" onMouseEnter={() => setMegaOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop?sale=1" className={cn("link-underline py-2", !transparent && "text-accent")} onMouseEnter={() => setMegaOpen(false)}>
                  Sale
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <Logo className={cn("text-2xl md:text-[1.9rem]", transparent && "text-white")} />

        <div className="flex flex-1 items-center justify-end gap-0.5 md:gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="group hidden h-10 items-center gap-3 rounded-full border border-current/20 pl-4 pr-2 text-sm transition hover:border-current/60 md:flex"
            aria-label="Search products"
          >
            <Search className="size-4" aria-hidden />
            <span className="opacity-70">Search</span>
            <kbd className="rounded-full bg-current/10 px-2 py-0.5 font-sans text-[10px] font-semibold tracking-wider opacity-80">⌘K</kbd>
          </button>
          <button type="button" onClick={() => setSearchOpen(true)} className="grid size-10 place-items-center rounded-full md:hidden" aria-label="Search products">
            <Search className="size-5" aria-hidden />
          </button>
          <ThemeToggle className="hidden md:grid" />
          <Link href="/account" className="grid size-10 place-items-center rounded-full transition hover:bg-foreground/10" aria-label="Account">
            <User className="size-[18px]" aria-hidden />
          </Link>
          <Link href="/wishlist" className="relative hidden size-10 place-items-center rounded-full transition hover:bg-foreground/10 md:grid" aria-label={`Wishlist, ${wishCount} items`}>
            <Heart className="size-[18px]" aria-hidden />
            <CountBadge count={wishCount} />
          </Link>
          <button
            type="button"
            data-cart-target
            onClick={() => setCartOpen(true)}
            className="relative hidden size-10 place-items-center rounded-full transition hover:bg-foreground/10 md:grid"
            aria-label={`Open cart, ${count} items`}
          >
            <motion.span key={cartBump} animate={cartBump ? { scale: [1, 1.35, 0.9, 1] } : undefined} transition={{ duration: 0.5 }} className="grid place-items-center">
              <ShoppingBag className="size-[18px]" aria-hidden />
            </motion.span>
            <CountBadge count={count} bumpKey={cartBump} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {megaOpen ? (
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            className="absolute inset-x-0 top-full hidden border-b bg-background text-foreground shadow-xl lg:block"
          >
            <div className="container-x grid grid-cols-12 gap-8 py-10">
              <div className="col-span-3">
                <p className="eyebrow mb-5">Collections</p>
                <ul className="space-y-3 font-display text-3xl">
                  <li>
                    <Link href="/shop?sort=newest" className="link-underline" onClick={() => setMegaOpen(false)}>New in</Link>
                  </li>
                  <li>
                    <Link href="/shop" className="link-underline" onClick={() => setMegaOpen(false)}>Shop all</Link>
                  </li>
                  <li>
                    <Link href="/shop?sale=1" className="link-underline italic text-accent" onClick={() => setMegaOpen(false)}>Sale</Link>
                  </li>
                </ul>
                <p className="mt-8 max-w-[16rem] text-sm text-muted-foreground">{brand.tagline}</p>
              </div>
              <ul className="col-span-9 grid grid-cols-4 gap-5">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/shop?category=${c.slug}`} className="group block" onClick={() => setMegaOpen(false)}>
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                        <Image src={c.image.src} alt={c.image.alt} fill sizes="20vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                      </div>
                      <p className="mt-3 font-display text-xl">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.blurb}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
