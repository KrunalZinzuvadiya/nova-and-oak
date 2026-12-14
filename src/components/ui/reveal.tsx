import type { CSSProperties, ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveal-on-scroll with zero JavaScript: CSS scroll-driven animations
 * (`animation-timeline: view()`). Browsers without support simply show content.
 */
export function Reveal({ delay = 0, className, style, children, ...rest }: ComponentProps<"div"> & { delay?: number }) {
  return (
    <div className={cn("reveal", className)} style={{ ...style, ["--reveal-delay" as string]: `${Math.round(delay * 500)}px` } as CSSProperties} {...rest}>
      {children}
    </div>
  );
}

/** Headline whose words rise in as it enters the viewport (CSS-only). */
export function SplitText({ text, className, as: Tag = "span", id }: { text: string; className?: string; as?: "span" | "h1" | "h2"; id?: string }) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={cn("split-text", className)} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <span className="split-word inline-block" style={{ ["--i" as string]: i } as CSSProperties}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
