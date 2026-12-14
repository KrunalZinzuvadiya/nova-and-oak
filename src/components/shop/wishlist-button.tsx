"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/store/wishlist";

export function WishlistButton({ productId, name, className, size = "md" }: { productId: string; name: string; className?: string; size?: "md" | "lg" }) {
  const active = useWishlist((s) => s.ids.includes(productId));
  const toggle = useWishlist((s) => s.toggle);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggle(productId);
        toast(added ? "Saved to your wishlist" : "Removed from wishlist", { description: name });
      }}
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full transition hover:scale-105 active:scale-90",
        size === "md" ? "size-9 bg-surface/85 text-foreground backdrop-blur" : "size-14 border hover:border-foreground",
        className,
      )}
    >
      <Heart
        className={cn("size-4", size === "lg" && "size-5", active && "fill-accent text-accent motion-safe:animate-[heart-pop_0.4s_ease-out]")}
        aria-hidden
      />
      {active ? <span className="absolute inset-0 rounded-full border-2 border-accent opacity-0 motion-safe:animate-[heart-ring_0.6s_ease-out]" aria-hidden /> : null}
    </button>
  );
}

export function SwatchDots({ colors, max = 4, className }: { colors: { name: string; hex: string }[]; max?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <span className="sr-only">Available in {colors.map((c) => c.name).join(", ")}</span>
      {colors.slice(0, max).map((c) => (
        <span key={c.name} className="size-3 rounded-full ring-1 ring-foreground/15" style={{ background: c.hex }} aria-hidden />
      ))}
      {colors.length > max ? <span className="text-[10px] text-muted-foreground" aria-hidden>+{colors.length - max}</span> : null}
    </div>
  );
}
