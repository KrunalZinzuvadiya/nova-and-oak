"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useUI } from "@/store/ui";

/** Renders product thumbnails that arc into the cart icon after add-to-cart. */
export function FlyLayer() {
  const flyers = useUI((s) => s.flyers);
  const land = useUI((s) => s.landFlyer);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      {flyers.map((f) => (
        <motion.div
          key={f.id}
          className="absolute left-0 top-0 overflow-hidden rounded-full shadow-2xl ring-2 ring-background"
          initial={{ x: f.from.x, y: f.from.y, width: f.from.w, height: f.from.h, opacity: 1, borderRadius: 16 }}
          animate={{
            x: [f.from.x, (f.from.x + f.to.x) / 2, f.to.x],
            y: [f.from.y, Math.min(f.from.y, f.to.y) - 120, f.to.y],
            width: [f.from.w, f.from.w * 0.5, 28],
            height: [f.from.h, f.from.h * 0.5, 28],
            borderRadius: [16, 60, 999],
            opacity: [1, 1, 0.6],
          }}
          transition={{ duration: 0.85, ease: [0.55, 0, 0.3, 1], times: [0, 0.45, 1] }}
          onAnimationComplete={() => land(f.id)}
        >
          <Image src={f.src} alt="" fill sizes="220px" className="object-cover" />
        </motion.div>
      ))}
    </div>
  );
}
