"use client";

import { AnimatePresence, motion } from "framer-motion";

export function CountBadge({ count, bumpKey = 0 }: { count: number; bumpKey?: number }) {
  return (
    <AnimatePresence>
      {count > 0 ? (
        <motion.span
          key={`${count}-${bumpKey}`}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          className="absolute -right-0.5 -top-0.5 grid min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-bold leading-[18px] text-accent-foreground tabular-nums"
          aria-hidden
        >
          {count > 99 ? "99+" : count}
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}
