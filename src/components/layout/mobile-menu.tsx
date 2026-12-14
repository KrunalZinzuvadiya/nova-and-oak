"use client";

import { ArrowUpRight, Heart, Package, User } from "lucide-react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { useUI } from "@/store/ui";
import { mainNav } from "./nav-data";
import { ThemeToggle } from "./theme-toggle";

export function MobileMenu() {
  const { menuOpen, setMenuOpen } = useUI();
  const close = () => setMenuOpen(false);
  return (
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent side="left" className="max-w-sm">
        <SheetHeader title="Menu" />
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
          <ul className="space-y-1">
            {mainNav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex items-center justify-between border-b py-4 font-display text-3xl"
                  style={{ animation: `fade-in .6s ${0.05 * i + 0.15}s both` }}
                >
                  {item.label}
                  <ArrowUpRight className="size-5 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid grid-cols-3 gap-3 text-xs font-semibold">
            {[
              { href: "/account", label: "Account", icon: User },
              { href: "/wishlist", label: "Wishlist", icon: Heart },
              { href: "/account?tab=orders", label: "Orders", icon: Package },
            ].map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="flex flex-col items-center gap-2 rounded-lg bg-muted py-4">
                  <Icon className="size-5" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between border-t px-6 py-4 text-sm text-muted-foreground">
          <span>{brand.email}</span>
          <ThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  );
}
