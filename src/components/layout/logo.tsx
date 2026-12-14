import Link from "next/link";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

export function Logo({ className, asLink = true }: { className?: string; asLink?: boolean }) {
  const mark = (
    <span className={cn("font-display text-[1.65rem] leading-none tracking-[-0.03em]", className)}>
      {brand.wordmark.left}
      <span className="mx-[0.12em] italic text-accent">{brand.wordmark.joiner}</span>
      {brand.wordmark.right}
    </span>
  );
  if (!asLink) return mark;
  return (
    <Link href="/" aria-label={`${brand.name} — home`} className="inline-flex">
      {mark}
    </Link>
  );
}
