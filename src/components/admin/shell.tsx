"use client";

import { ArrowUpRight, LayoutDashboard, Menu, Package, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/products", label: "Products", icon: Package },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="space-y-1">
      {nav.map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition", active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
            >
              <Icon className="size-4" aria-hidden /> {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function SidebarFooter() {
  return (
    <div className="space-y-3 border-t p-4">
      <Link href="/" className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground">
        View storefront <ArrowUpRight className="size-4" aria-hidden />
      </Link>
      <div className="flex items-center gap-3 px-3">
        <span className="grid size-9 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground" aria-hidden>
          AD
        </span>
        <span className="min-w-0 flex-1 text-sm">
          <span className="block truncate font-semibold">Admin Demo</span>
          <span className="block truncate text-xs text-muted-foreground">Store owner</span>
        </span>
        <ThemeToggle />
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-dvh bg-background md:grid md:grid-cols-[248px_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-surface md:flex" aria-label="Admin">
        <div className="flex h-16 items-center gap-2 px-6">
          <Logo className="text-2xl" />
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Admin</span>
        </div>
        <nav aria-label="Admin sections" className="flex-1 px-3 py-4">
          <NavLinks />
        </nav>
        <SidebarFooter />
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-surface/90 px-4 backdrop-blur md:hidden">
          <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full" aria-label="Open admin menu">
            <Menu className="size-5" aria-hidden />
          </button>
          <Logo className="text-xl" />
          <ThemeToggle />
        </header>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="left" className="max-w-xs">
            <SheetHeader title="Admin" />
            <nav aria-label="Admin sections" className="flex-1 p-3">
              <NavLinks onNavigate={() => setOpen(false)} />
            </nav>
            <SidebarFooter />
          </SheetContent>
        </Sheet>
        <div className="border-b bg-accent/10 px-4 py-2 text-center text-xs text-foreground md:px-8">
          Demo dashboard — figures are sample data. Product edits are saved to this browser only.
        </div>
        <main id="main" className="flex-1 px-4 py-8 md:px-8 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}

export function PageTitle({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
