import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({ icon: Icon, title, children, action, className }: { icon: LucideIcon; title: string; children?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center px-6 py-20 text-center", className)}>
      <div className="relative mb-8 grid size-28 place-items-center">
        <span className="absolute inset-0 rounded-full border border-dashed border-foreground/25 motion-safe:animate-[spin_30s_linear_infinite]" aria-hidden />
        <span className="absolute inset-3 rounded-full bg-muted" aria-hidden />
        <Icon className="relative size-9 text-accent" strokeWidth={1.25} aria-hidden />
      </div>
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      {children ? <div className="mt-3 max-w-sm text-muted-foreground">{children}</div> : null}
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
