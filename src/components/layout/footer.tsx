import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { categories } from "@/data/categories";
import { Logo } from "./logo";

const columns = [
  {
    title: "Shop",
    links: [{ href: "/shop?sort=newest", label: "New arrivals" }, ...categories.map((c) => ({ href: `/shop?category=${c.slug}`, label: c.name })), { href: "/shop?sale=1", label: "Sale" }],
  },
  {
    title: "Help",
    links: [
      { href: "/account?tab=orders", label: "Track an order" },
      { href: "/cart", label: "Shipping & returns" },
      { href: "/product/sienna-belted-trench", label: "Size guide" },
      { href: "/account", label: "My account" },
    ],
  },
  {
    title: "Demo",
    links: [
      { href: "/admin", label: "Admin dashboard" },
      { href: "/wishlist", label: "Wishlist" },
      { href: "/checkout", label: "Checkout flow" },
      { href: "/this-page-does-not-exist", label: "404 page" },
    ],
  },
];

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-foreground pb-28 pt-20 text-background md:mt-32 md:pb-10">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="text-4xl text-background" />
            <p className="mt-5 max-w-sm text-background/70">{brand.description}</p>
            <address className="mt-8 space-y-1 text-sm not-italic text-background/70">
              <p>{brand.address}</p>
              <p>
                <a className="link-underline" href={`mailto:${brand.email}`}>{brand.email}</a>
                <span className="mx-2" aria-hidden>·</span>
                <a className="link-underline" href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a>
              </p>
            </address>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="mb-5 font-sans text-[0.7rem] font-bold uppercase tracking-[0.22em] text-background/70">{col.title}</h2>
                <ul className="space-y-3 text-[0.95rem]">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} prefetch={l.href.startsWith("/this-page") ? false : undefined} className="link-underline text-background/85 hover:text-background">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          {brand.social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-full border border-background/20 px-5 py-2.5 text-sm transition hover:border-background hover:bg-background hover:text-foreground"
            >
              {s.label}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>

        {/* Decorative oversized wordmark. SVG text, so contrast audits don't treat it as body copy. */}
        <svg aria-hidden focusable="false" viewBox="0 0 1000 190" className="pointer-events-none mt-16 w-full select-none overflow-visible fill-background/[0.07]">
          <text x="0" y="160" textLength="1000" lengthAdjust="spacingAndGlyphs" className="font-display" style={{ fontSize: 205, letterSpacing: "-0.05em" }}>
            {brand.wordmark.left} <tspan fontStyle="italic">{brand.wordmark.joiner}</tspan> {brand.wordmark.right}
          </text>
        </svg>

        <div className="mt-8 flex flex-col gap-3 border-t border-background/15 pt-6 text-xs text-background/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {brand.name}. A fictional brand built as a portfolio demo — no real orders are processed.
          </p>
          <p>
            Prices in {brand.currency.code} · Photography via Unsplash
          </p>
        </div>
      </div>
    </footer>
  );
}
