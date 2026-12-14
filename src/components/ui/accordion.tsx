"use client";

import { Accordion as A } from "radix-ui";
import { Plus } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Accordion = A.Root;

export function AccordionItem({ className, ...props }: ComponentProps<typeof A.Item>) {
  return <A.Item className={cn("border-b", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof A.Trigger>) {
  return (
    <A.Header asChild>
      <h2 className="flex font-sans">
      <A.Trigger
        className={cn(
          "group flex flex-1 items-center justify-between py-5 text-left text-sm font-semibold uppercase tracking-[0.14em] transition hover:text-accent",
          className,
        )}
        {...props}
      >
        {children}
        <Plus className="size-4 shrink-0 transition-transform duration-500 ease-out-expo group-data-[state=open]:rotate-45" aria-hidden />
      </A.Trigger>
      </h2>
    </A.Header>
  );
}

export function AccordionContent({ className, children, ...props }: ComponentProps<typeof A.Content>) {
  return (
    <A.Content className="anim-accordion overflow-hidden text-[0.95rem] leading-relaxed text-muted-foreground" {...props}>
      <div className={cn("pb-6", className)}>{children}</div>
    </A.Content>
  );
}
