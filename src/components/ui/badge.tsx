import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em]", {
  variants: {
    variant: {
      default: "bg-foreground text-background",
      accent: "bg-accent text-accent-foreground",
      outline: "border border-current",
      muted: "bg-muted text-muted-foreground",
      surface: "bg-surface/90 text-foreground backdrop-blur",
      success: "bg-success/15 text-success",
      warning: "bg-accent/15 text-accent",
      danger: "bg-danger/15 text-danger",
      info: "bg-secondary/15 text-secondary",
    },
  },
  defaultVariants: { variant: "default" },
});

export function Badge({ className, variant, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
