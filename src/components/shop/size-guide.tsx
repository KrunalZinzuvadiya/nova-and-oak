"use client";

import { Ruler } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { CategorySlug } from "@/lib/types";

const apparel = {
  head: ["Size", "Chest (cm)", "Waist (cm)", "Hip (cm)", "IN / UK"],
  rows: [
    ["XS", "82–86", "64–68", "88–92", "6"],
    ["S", "87–91", "69–73", "93–97", "8"],
    ["M", "92–97", "74–79", "98–103", "10–12"],
    ["L", "98–104", "80–86", "104–110", "14"],
    ["XL", "105–112", "87–94", "111–118", "16"],
  ],
};

const footwear = {
  head: ["UK", "EU", "US (M)", "US (W)", "Foot length (cm)"],
  rows: [
    ["5", "38", "6", "7.5", "23.8"],
    ["6", "39", "7", "8.5", "24.6"],
    ["7", "40.5", "8", "9.5", "25.4"],
    ["8", "42", "9", "10.5", "26.2"],
    ["9", "43", "10", "11.5", "27.1"],
    ["10", "44.5", "11", "12.5", "27.9"],
  ],
};

export function SizeGuide({ open, onOpenChange, category }: { open: boolean; onOpenChange: (o: boolean) => void; category: CategorySlug }) {
  const table = category === "footwear" ? footwear : apparel;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0">
        <div className="border-b p-6 md:p-8">
          <p className="eyebrow mb-2 flex items-center gap-2">
            <Ruler className="size-4" aria-hidden /> Fit & sizing
          </p>
          <DialogTitle className="text-3xl md:text-4xl">Size guide</DialogTitle>
          <DialogDescription className="mt-2">
            {category === "footwear"
              ? "Our shoes run true to size. Between sizes? Go up half a size for boots."
              : "Measurements are body measurements, not garment. Our cuts are relaxed — size down for a closer fit."}
          </DialogDescription>
        </div>
        <div className="overflow-x-auto p-6 md:p-8">
          <table className="w-full text-sm">
            <caption className="sr-only">Size chart</caption>
            <thead>
              <tr className="border-b text-left">
                {table.head.map((h) => (
                  <th key={h} scope="col" className="pb-3 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r[0]} className="border-b last:border-0">
                  {r.map((c, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="py-3 pr-4 text-left font-semibold">
                        {c}
                      </th>
                    ) : (
                      <td key={i} className="py-3 pr-4 tabular-nums">
                        {c}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8 grid gap-4 rounded-lg bg-muted p-5 text-sm sm:grid-cols-3">
            {(category === "footwear"
              ? [["Length", "Stand on paper, mark heel and longest toe."], ["Width", "Measure across the widest part."], ["Time", "Measure in the evening, when feet are largest."]]
              : [["Chest", "Around the fullest part, under the arms."], ["Waist", "Around your natural waistline."], ["Hip", "Around the fullest part of the hips."]]
            ).map(([k, v]) => (
              <div key={k}>
                <p className="font-semibold">{k}</p>
                <p className="mt-1 text-muted-foreground">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
