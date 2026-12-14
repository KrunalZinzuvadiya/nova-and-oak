import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-accent" aria-hidden>
      <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

/** Infinite CSS marquee of brand promises. Pauses on hover; static under reduced motion. */
export function PromiseMarquee({ className }: { className?: string }) {
  const items = [`Free shipping over ${formatPrice(brand.commerce.freeShippingThreshold)}`, ...brand.promises];
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 pr-8 font-display text-2xl italic md:text-3xl">
          {t}
          <Star />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Our promises" className={cn("group overflow-hidden border-y bg-surface py-5 md:py-6", className)}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]" style={{ ["--marquee-duration" as string]: "45s" }}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
