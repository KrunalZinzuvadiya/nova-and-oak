import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Tiny inline SVG sparkline — no axes, the last point marked. */
export function Sparkline({ data, className }: { data: number[]; className?: string }) {
  const w = 120;
  const h = 36;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 3 - ((v - min) / (max - min || 1)) * (h - 6)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const last = pts.at(-1)!;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn("h-9 w-28 overflow-visible", className)} aria-hidden>
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="var(--accent)" opacity={0.12} />
      <path d={line} fill="none" stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r={3.5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
    </svg>
  );
}

export function KpiCard({ label, value, delta, series, hint }: { label: string; value: string; delta: number; series: number[]; hint: string }) {
  const up = delta >= 0;
  return (
    <div className="rounded-xl border bg-surface p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-display text-3xl tabular-nums md:text-4xl">{value}</p>
        <Sparkline data={series} />
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs">
        <span className={cn("inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold", up ? "bg-success/15 text-success" : "bg-danger/15 text-danger")}>
          {up ? <ArrowUpRight className="size-3" aria-hidden /> : <ArrowDownRight className="size-3" aria-hidden />}
          {up ? "+" : "−"}
          {Math.abs(delta).toFixed(1)}%
        </span>
        <span className="text-muted-foreground">{hint}</span>
      </p>
    </div>
  );
}
