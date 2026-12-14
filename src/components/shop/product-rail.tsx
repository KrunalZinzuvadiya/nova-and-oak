"use client";

import { motion, useScroll } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

/** Horizontal, drag-to-scroll product rail with snap, arrows and a progress line. */
export function ProductRail({ products, className, label }: { products: Product[]; className?: string; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, startX: 0, scroll: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const { scrollXProgress } = useScroll({ container: ref });

  const scrollBy = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });

  const onDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    drag.current = { active: true, startX: e.clientX, scroll: ref.current.scrollLeft, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d.active || !ref.current) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6 && !d.moved) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) ref.current.scrollLeft = d.scroll - dx;
  };
  const onUp = () => {
    drag.current.active = false;
    setDragging(false);
  };

  return (
    <div className={cn("relative", className)}>
      <ul
        ref={ref}
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        className={cn(
          "no-scrollbar flex gap-4 overflow-x-auto overscroll-x-contain scroll-px-[max(1.25rem,calc((100vw-1440px)/2+3.5rem))] px-[max(1.25rem,calc((100vw-1440px)/2+3.5rem))] pb-2 md:gap-6",
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory",
        )}
      >
        {products.map((p, i) => (
          <li key={p.id} className="w-[68vw] shrink-0 snap-start sm:w-[40vw] lg:w-[24vw] xl:w-[20vw]">
            <ProductCard product={p} priority={i < 2} sizes="(min-width:1024px) 24vw, (min-width:640px) 40vw, 68vw" />
          </li>
        ))}
      </ul>
      <div className="container-x mt-10 flex items-center gap-6">
        <div className="h-px flex-1 bg-border" aria-hidden>
          <motion.div className="h-px origin-left bg-foreground" style={{ scaleX: scrollXProgress }} />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollBy(-1)} className="grid size-11 place-items-center rounded-full border transition hover:bg-foreground hover:text-background" aria-label="Scroll left">
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button type="button" onClick={() => scrollBy(1)} className="grid size-11 place-items-center rounded-full border transition hover:bg-foreground hover:text-background" aria-label="Scroll right">
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
